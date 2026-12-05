/* Shared App Store landing interactions. Both locales render complete HTML without this script. */
(function bindAppStoreLanding() {
    const isChinese = document.documentElement.lang.startsWith("zh");

    /**
     * Initializes non-essential motion and interactions.
     *
     * The page deliberately renders all content before JavaScript runs. This
     * avoids a blank first paint and keeps the landing page usable when scripts
     * or third-party resources fail.
     */
    (function initializeLandingPage() {
        const header = document.getElementById("site-header");
        const showcase = document.getElementById("inside");
        const showcaseSticky = document.getElementById("showcase-sticky");
        const showcaseStage = document.getElementById("showcase-stage");
        const slides = showcaseStage ? Array.from(showcaseStage.querySelectorAll(".showcase-slide")) : [];
        const dots = Array.from(document.querySelectorAll("[data-showcase-index]"));
        const status = document.getElementById("showcase-status");
        const previousButton = document.querySelector("[data-showcase-previous]");
        const nextButton = document.querySelector("[data-showcase-next]");
        const imageLightbox = document.getElementById("image-lightbox");
        const lightboxImage = document.getElementById("image-lightbox-image");
        const lightboxCloseButton = document.querySelector("[data-lightbox-close]");
        const showcaseShots = Array.from(document.querySelectorAll(".showcase-shot"));
        const compactShowcase = window.matchMedia("(max-width: 980px)");
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let activeShowcaseIndex = 0;
        let headerFramePending = false;
        let showcaseFramePending = false;
        let lightboxTrigger = null;
        let lightboxCloseTimer = 0;
        let wheelGestureConsumed = false;
        let wheelGestureStartedAt = Number.NEGATIVE_INFINITY;
        let lastWheelEventAt = Number.NEGATIVE_INFINITY;
        let lastWheelMagnitude = 0;
        let wheelGesturePeakMagnitude = 0;
        let wheelGestureHasDecayed = false;
        let wheelGestureDirection = 0;

        const wheelGestureGap = 96;
        const wheelGestureMinimumLock = 280;
        const wheelGestureRestartFloor = 6;
        const wheelGestureRestartRatio = 1.6;

        function finalizeLightboxClose(restoreFocus) {
            window.clearTimeout(lightboxCloseTimer);
            imageLightbox?.classList.remove("is-closing");
            if (imageLightbox?.open) imageLightbox.close();
            document.documentElement.classList.remove("is-lightbox-open");

            if (restoreFocus && lightboxTrigger?.isConnected) {
                lightboxTrigger.focus({ preventScroll: true });
            }
            lightboxTrigger = null;
        }

        /**
         * Keeps the dialog mounted until its exit animation finishes. Scroll
         * dismissals intentionally do not restore focus because doing so would
         * fight the user's current navigation intent.
         */
        function closeImageLightbox(options) {
            if (!imageLightbox?.open || imageLightbox.classList.contains("is-closing")) return;
            const restoreFocus = options?.restoreFocus !== false;

            if (prefersReducedMotion) {
                finalizeLightboxClose(restoreFocus);
                return;
            }

            imageLightbox.classList.add("is-closing");
            lightboxCloseTimer = window.setTimeout(function finishLightboxClose() {
                finalizeLightboxClose(restoreFocus);
            }, 220);
        }

        function openImageLightbox(shot) {
            const source = shot.currentSrc || shot.src;
            if (!source) return;

            if (!imageLightbox || !lightboxImage || typeof imageLightbox.showModal !== "function") {
                window.open(source, "_blank", "noopener,noreferrer");
                return;
            }

            lightboxTrigger = shot;
            shot.focus({ preventScroll: true });
            imageLightbox.classList.remove("is-closing");
            lightboxImage.src = source;
            lightboxImage.alt = shot.alt;
            document.documentElement.classList.add("is-lightbox-open");
            imageLightbox.showModal();
        }

        /**
         * Updates the compact sticky-header treatment without performing layout
         * work on every native scroll event.
         */
        function updateHeader() {
            if (!header || headerFramePending) return;
            headerFramePending = true;
            window.requestAnimationFrame(function applyHeaderState() {
                header.classList.toggle("is-scrolled", window.scrollY > 16);
                headerFramePending = false;
            });
        }

        /**
         * Places the active screenshot on an open canvas while keeping its
         * immediate neighbors visible at the edges. The neighboring previews
         * make the horizontal direction legible without drawing a container.
         */
        function applyShowcaseIndex(index) {
            if (!slides.length) return;

            activeShowcaseIndex = Math.max(0, Math.min(Math.round(index), slides.length - 1));
            const allSlidesVisible = compactShowcase.matches || prefersReducedMotion;
            slides.forEach(function updateSlide(slide, slideIndex) {
                const delta = slideIndex - activeShowcaseIndex;
                const distance = Math.abs(delta);
                const proximity = distance === 0 ? 1 : 0;
                const neighborPreview = distance === 1 ? 0.22 : 0;
                const visibility = Math.max(proximity, neighborPreview);
                const scale = 0.72 + proximity * 0.28;
                const rotation = Math.max(-4, Math.min(4, delta * 2));
                const media = slide.querySelector(".showcase-media");
                const caption = slide.querySelector(".showcase-caption");

                slide.style.opacity = allSlidesVisible ? "1" : visibility.toFixed(3);
                slide.style.zIndex = String(20 - Math.round(distance * 10));
                slide.classList.toggle("is-active", slideIndex === activeShowcaseIndex);
                slide.setAttribute("aria-hidden", allSlidesVisible || slideIndex === activeShowcaseIndex ? "false" : "true");
                if (media) {
                    media.style.transform = allSlidesVisible
                        ? "none"
                        : "translate3d(" + (delta * 62).toFixed(2) + "%, 0, 0) scale(" + scale.toFixed(4) + ") rotate(" + rotation.toFixed(2) + "deg)";
                }
                if (caption) {
                    caption.style.opacity = allSlidesVisible || slideIndex === activeShowcaseIndex ? "1" : "0";
                    caption.style.transform = allSlidesVisible || slideIndex === activeShowcaseIndex ? "translateY(0)" : "translateY(8px)";
                }
            });

            dots.forEach(function updateDot(dot, dotIndex) {
                dot.setAttribute("aria-current", dotIndex === activeShowcaseIndex ? "true" : "false");
            });

            if (status) {
                status.textContent = String(activeShowcaseIndex + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
            }

            if (previousButton) previousButton.disabled = activeShowcaseIndex === 0;
            if (nextButton) nextButton.disabled = activeShowcaseIndex === slides.length - 1;
        }

        /**
         * Synchronizes the selected screenshot when the document position is
         * changed by buttons, keyboard navigation, resize, or browser history.
         * The nearest integer index is intentional: screenshots must never
         * remain blurred in a fractional transition state.
         */
        function updateShowcaseFromScroll() {
            if (!showcase || !slides.length) return;
            if (compactShowcase.matches || prefersReducedMotion) {
                // A viewport can cross the desktop breakpoint without a
                // reload. Re-apply accessibility state so every horizontally
                // swipeable card remains exposed to assistive technology.
                applyShowcaseIndex(activeShowcaseIndex);
                return;
            }

            const sectionRect = showcase.getBoundingClientRect();
            const travel = Math.max(1, showcase.offsetHeight - window.innerHeight);
            const progress = Math.max(0, Math.min(1, -sectionRect.top / travel));
            applyShowcaseIndex(Math.round(progress * (slides.length - 1)));
        }

        function scheduleShowcaseUpdate() {
            if (showcaseFramePending) return;
            showcaseFramePending = true;
            window.requestAnimationFrame(function updateShowcaseFrame() {
                updateShowcaseFromScroll();
                showcaseFramePending = false;
            });
        }

        /**
         * Overrides the page-level smooth-scroll rule for one synchronous
         * showcase jump. The sticky viewport does not visibly move, while the
         * screenshot layers animate independently to the next exact state.
         */
        function scrollWindowImmediately(top) {
            const root = document.documentElement;
            const previousInlineBehavior = root.style.scrollBehavior;
            root.style.scrollBehavior = "auto";
            window.scrollTo({ top: top, behavior: "auto" });
            root.style.scrollBehavior = previousInlineBehavior;
        }

        /**
         * Moves to an exact product-journey step. Desktop document movement is
         * immediate because the sticky canvas does not visually move; the
         * screenshot layers provide the transition. This prevents native
         * smooth scrolling from reintroducing fractional visual states.
         */
        function showScreenshot(index, behavior) {
            if (!showcase || !slides.length) return;
            const nextIndex = Math.max(0, Math.min(index, slides.length - 1));

            if (compactShowcase.matches) {
                showcaseStage?.scrollTo({
                    left: slides[nextIndex].offsetLeft,
                    behavior: behavior || "smooth"
                });
                return;
            }

            applyShowcaseIndex(nextIndex);
            const sectionTop = window.scrollY + showcase.getBoundingClientRect().top;
            const travel = Math.max(1, showcase.offsetHeight - window.innerHeight);
            const progress = slides.length > 1 ? nextIndex / (slides.length - 1) : 0;
            scrollWindowImmediately(sectionTop + travel * progress);
        }

        /**
         * Detects a new physical gesture without waiting for macOS momentum to
         * stop. Browsers do not expose a portable gesture identifier, so a
         * short event gap, an intentional reversal, or renewed force after
         * decay are treated as a new input. Inertial decay never extends a
         * timeout and therefore cannot lock navigation for several seconds.
         */
        function isFreshWheelGesture(direction, magnitude, now) {
            if (!wheelGestureConsumed) return true;

            const gap = now - lastWheelEventAt;
            const elapsed = now - wheelGestureStartedAt;
            const restartedAfterPause = gap >= wheelGestureGap;
            const deliberatelyReversed =
                elapsed >= 160 &&
                direction !== wheelGestureDirection &&
                magnitude >= 3;
            const restartedWithForce =
                elapsed >= wheelGestureMinimumLock &&
                wheelGestureHasDecayed &&
                magnitude >= wheelGestureRestartFloor &&
                magnitude >= Math.max(1, lastWheelMagnitude) * wheelGestureRestartRatio;

            return restartedAfterPause || deliberatelyReversed || restartedWithForce;
        }

        function rememberWheelSample(magnitude, now) {
            if (magnitude > wheelGesturePeakMagnitude) {
                wheelGesturePeakMagnitude = magnitude;
            } else if (magnitude <= wheelGesturePeakMagnitude * 0.55) {
                wheelGestureHasDecayed = true;
            }

            lastWheelMagnitude = magnitude;
            lastWheelEventAt = now;
        }

        function beginWheelGesture(direction, magnitude, now) {
            wheelGestureConsumed = true;
            wheelGestureStartedAt = now;
            wheelGestureDirection = direction;
            wheelGesturePeakMagnitude = magnitude;
            wheelGestureHasDecayed = false;
            rememberWheelSample(magnitude, now);
        }

        function isShowcasePinned() {
            if (!showcase || !showcaseSticky || compactShowcase.matches || prefersReducedMotion) return false;
            const rect = showcase.getBoundingClientRect();
            return rect.top <= 1 && rect.bottom >= window.innerHeight - 1;
        }

        /**
         * Converts vertical desktop wheel gestures into discrete horizontal
         * product-journey steps. At the outer boundaries the event is released,
         * allowing normal page scrolling to resume.
         */
        function handleShowcaseWheel(event) {
            if (imageLightbox?.open) {
                const delta =
                    Math.abs(event.deltaY) >= Math.abs(event.deltaX)
                        ? event.deltaY
                        : event.deltaX;
                const magnitude = Math.abs(delta);
                if (magnitude < 1) return;

                // The gesture that dismisses the enlarged image must not also
                // advance the product journey underneath it.
                event.preventDefault();
                const now = performance.now();
                if (!imageLightbox.classList.contains("is-closing")) {
                    beginWheelGesture(delta > 0 ? 1 : -1, magnitude, now);
                    closeImageLightbox({ restoreFocus: false });
                } else {
                    rememberWheelSample(magnitude, now);
                }
                return;
            }

            if (!isShowcasePinned()) return;
            if (Math.abs(event.deltaY) <= Math.abs(event.deltaX) || Math.abs(event.deltaY) < 1) return;

            const direction = event.deltaY > 0 ? 1 : -1;
            const magnitude = Math.abs(event.deltaY);
            const now = performance.now();

            if (!isFreshWheelGesture(direction, magnitude, now)) {
                event.preventDefault();
                rememberWheelSample(magnitude, now);
                return;
            }

            const leavingAtBoundary =
                (direction < 0 && activeShowcaseIndex === 0) ||
                (direction > 0 && activeShowcaseIndex === slides.length - 1);
            if (leavingAtBoundary) {
                wheelGestureConsumed = false;
                return;
            }

            event.preventDefault();
            beginWheelGesture(direction, magnitude, now);
            showScreenshot(activeShowcaseIndex + direction, "auto");
        }

        window.addEventListener("scroll", function synchronizeScrollEffects() {
            if (imageLightbox?.open) {
                closeImageLightbox({ restoreFocus: false });
            }
            updateHeader();
            scheduleShowcaseUpdate();
        }, { passive: true });
        window.addEventListener("resize", scheduleShowcaseUpdate, { passive: true });
        window.addEventListener("wheel", handleShowcaseWheel, { passive: false });

        previousButton?.addEventListener("click", function showPrevious() {
            showScreenshot(activeShowcaseIndex - 1);
        });

        nextButton?.addEventListener("click", function showNext() {
            showScreenshot(activeShowcaseIndex + 1);
        });

        dots.forEach(function bindDot(dot) {
            dot.addEventListener("click", function chooseScreenshot() {
                showScreenshot(Number(dot.dataset.showcaseIndex));
            });
        });

        showcaseSticky?.addEventListener("keydown", function navigateScreenshots(event) {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            showScreenshot(activeShowcaseIndex + (event.key === "ArrowRight" ? 1 : -1));
        });

        showcaseShots.forEach(function bindScreenshotLightbox(shot) {
            shot.tabIndex = 0;
            shot.setAttribute("role", "button");
            shot.setAttribute("aria-haspopup", "dialog");
            shot.setAttribute("aria-label", isChinese ? `放大：${shot.alt}` : `Enlarge ${shot.alt}`);

            shot.addEventListener("click", function enlargeScreenshot() {
                openImageLightbox(shot);
            });

            shot.addEventListener("keydown", function enlargeScreenshotWithKeyboard(event) {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                openImageLightbox(shot);
            });
        });

        lightboxCloseButton?.addEventListener("click", function dismissLightbox() {
            closeImageLightbox();
        });

        lightboxImage?.addEventListener("click", function dismissEnlargedImage() {
            closeImageLightbox();
        });

        imageLightbox?.addEventListener("click", function dismissFromBackdrop(event) {
            if (event.target === imageLightbox) {
                closeImageLightbox();
            }
        });

        imageLightbox?.addEventListener("cancel", function animateEscapeDismissal(event) {
            event.preventDefault();
            closeImageLightbox();
        });

        imageLightbox?.addEventListener("touchmove", function dismissFromTouchScroll(event) {
            event.preventDefault();
            closeImageLightbox({ restoreFocus: false });
        }, { passive: false });

        imageLightbox?.addEventListener("keydown", function dismissFromKeyboardScroll(event) {
            const scrollKeys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "];
            if (!scrollKeys.includes(event.key) || event.target === lightboxCloseButton) return;
            event.preventDefault();
            closeImageLightbox({ restoreFocus: false });
        });

        applyShowcaseIndex(0);
        updateHeader();
        updateShowcaseFromScroll();

        if (!prefersReducedMotion && "IntersectionObserver" in window) {
            const revealNodes = Array.from(document.querySelectorAll("[data-reveal]"));
            const revealObserver = new IntersectionObserver(function revealOnEntry(entries) {
                entries.forEach(function reveal(entry) {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                });
            }, {
                threshold: 0.08,
                rootMargin: "0px 0px -36px 0px"
            });

            revealNodes.forEach(function prepareReveal(node) {
                node.classList.add("is-reveal-pending");
                revealObserver.observe(node);
            });
        }

        if (window.lucide) {
            window.lucide.createIcons();
        } else {
            window.addEventListener("load", function renderDeferredIcons() {
                window.lucide?.createIcons();
            }, { once: true });
        }
    })();

    /**
     * Uses the public SVG embed contract from the History API README. Theme
     * images load together only on submission; failed requests keep the last
     * working preview and embed paired. No API key or cross-origin fetch is
     * needed because SVGs are loaded as images, not inserted into the DOM.
     */
    (function initializeStarHistory() {
        const form = document.getElementById("history-form");
        const repository = document.getElementById("history-repo");
        const locale = document.getElementById("history-locale");
        const update = document.getElementById("history-update");
        const updateLabel = document.getElementById("history-update-label");
        const status = document.getElementById("history-status");
        const code = document.getElementById("history-code");
        const copy = document.getElementById("history-copy");
        const copyLabel = document.getElementById("history-copy-label");
        const codeDetails = document.getElementById("history-code-details");
        const compare = document.getElementById("history-compare");
        const range = document.getElementById("history-range");
        const previewName = document.getElementById("history-preview-repo");
        const light = document.getElementById("history-light");
        const dark = document.getElementById("history-dark");
        let copyReset;
        // Get the idle button text from each static locale; only state changes need JS translations.
        const copyText = copyLabel.textContent;
        const previewText = updateLabel.textContent;

        function cardURL(repo, theme, language) {
            const path = repo.split("/").map(encodeURIComponent).join("/");
            return `https://history.starcat.ink/embed/v1/repos/${path}/star-history.svg?theme=${theme}&locale=${language}`;
        }

        // HTML attributes require escaped query separators; image requests do not.
        function embedHTML(repo, language) {
            const lightURL = cardURL(repo, "light", language).replaceAll("&", "&amp;");
            const darkURL = cardURL(repo, "dark", language).replaceAll("&", "&amp;");
            return `<a href="https://github.com/starcat-app/Starcat" target="_blank" rel="noopener noreferrer">\n  <picture data-starcat-star-history>\n    <source\n      media="(prefers-color-scheme: dark)"\n      srcset="${darkURL}">\n    <img\n      alt="${repo} Star History"\n      src="${lightURL}">\n  </picture>\n</a>`;
        }

        function resetCopyFeedback() {
            window.clearTimeout(copyReset);
            copyLabel.textContent = copyText;
            copy.classList.remove("is-copied");
        }

        function loadCard(url) {
            return new Promise(function waitForCard(resolve, reject) {
                const image = new Image();
                const timeout = window.setTimeout(function stopWaiting() {
                    image.onload = image.onerror = null;
                    reject(new Error("Card request timed out"));
                }, 20000);
                image.onload = function cardLoaded() {
                    window.clearTimeout(timeout);
                    resolve(image);
                };
                image.onerror = function cardFailed() {
                    window.clearTimeout(timeout);
                    reject(new Error("Card unavailable"));
                };
                image.src = url;
            });
        }

        range.addEventListener("input", function revealTheme() {
            const value = Number(range.value);
            compare.style.setProperty("--history-split", `${value}%`);
            range.setAttribute("aria-valuetext", isChinese ? `${value}% 浅色，${100 - value}% 深色` : `${value}% light, ${100 - value}% dark`);
        });
        repository.addEventListener("input", function clearRepositoryError() {
            repository.setCustomValidity("");
        });

        form.addEventListener("submit", async function updateCard(event) {
            event.preventDefault();
            if (update.disabled) return;
            const repo = repository.value.trim();
            if (!/^[a-z\d][a-z\d-]{0,38}\/[a-z\d_.-]{1,100}$/i.test(repo) || /\/(\.|\.\.)$/.test(repo)) {
                repository.setCustomValidity(isChinese ? "请按 owner/repository 格式输入公开的 GitHub 仓库。" : "Enter a public GitHub repository as owner/repository.");
                repository.reportValidity();
                return;
            }
            const language = locale.querySelector("input:checked").value;
            update.disabled = repository.disabled = locale.disabled = true;
            updateLabel.textContent = isChinese ? "加载中…" : "Loading…";
            compare.setAttribute("aria-busy", "true");
            status.textContent = isChinese ? `正在加载 ${repo}… 首次加载可能需要一点时间。` : `Loading ${repo}… First-time requests may take a moment.`;
            try {
                const images = await Promise.all([loadCard(cardURL(repo, "light", language)), loadCard(cardURL(repo, "dark", language))]);
                [light, dark].forEach(function showCard(image, index) {
                    image.width = images[index].naturalWidth;
                    image.height = images[index].naturalHeight;
                    image.src = images[index].src;
                });
                dark.alt = isChinese ? `${repo} 的 Star 历史卡片` : `${repo} Star History card`;
                previewName.textContent = repo;
                repository.value = repo;
                code.value = embedHTML(repo, language);
                resetCopyFeedback();
                status.textContent = isChinese ? "预览已更新，可以复制。" : "Preview updated. Ready to copy.";
            } catch {
                status.textContent = isChinese ? "暂时无法加载卡片。请确认仓库公开且有足够的 Star 历史，再试一次。上次预览和 HTML 不变。" : "Couldn’t load this card. Check that the repository is public and has enough Star history, then try again. The previous preview and HTML are unchanged.";
            } finally {
                update.disabled = repository.disabled = locale.disabled = false;
                updateLabel.textContent = previewText;
                compare.removeAttribute("aria-busy");
            }
        });

        copy.addEventListener("click", async function copyEmbed() {
            resetCopyFeedback();
            try {
                await navigator.clipboard.writeText(code.value);
                copyLabel.textContent = isChinese ? "已复制！" : "Copied!";
                copy.classList.add("is-copied");
                copyReset = window.setTimeout(resetCopyFeedback, 1500);
            } catch {
                // Reveal the collapsed source before focusing it for manual copying.
                codeDetails.open = true;
                code.focus();
                code.select();
                status.textContent = isChinese ? "无法访问剪贴板。已选中 HTML，按 ⌘C 或 Ctrl+C 复制。" : "Clipboard access is unavailable. The HTML is selected; press ⌘C or Ctrl+C to copy.";
            }
        });

        [light, dark].forEach(function watchInitialCard(image) {
            image.addEventListener("error", function showImageError() {
                status.textContent = isChinese ? "暂时无法预览卡片。可点击「预览」重试，或复制 HTML 到 README 试用。" : "The card preview is unavailable. Use Update preview to retry, or copy the HTML to try it in your README.";
            });
        });
        code.value = embedHTML(repository.value, locale.querySelector("input:checked").value);
        update.disabled = copy.disabled = false;
    })();

    /**
     * Reuses one player for all three tours. Changing tabs pauses the current
     * stream before replacing its source, so hidden demos never download in
     * parallel and the CDN remains the only video origin. A tab switch always
     * returns to the poster; playback requires an explicit user action.
     */
    (function initializeProductVideos() {
        document.querySelectorAll("[data-video-showcase]").forEach(function bindVideoShowcase(root) {
            const tabs = Array.from(root.querySelectorAll("[data-video-tab]"));
            const panel = root.querySelector('[role="tabpanel"]');
            const video = root.querySelector("video");
            const source = video?.querySelector("source");
            const currentTitle = root.querySelector("[data-video-current-title]");
            const currentDuration = root.querySelector("[data-video-current-duration]");
            if (!tabs.length || !panel || !video || !source || !currentTitle || !currentDuration) return;

            function activate(tab, shouldFocus) {
                if (!tab || tab.classList.contains("is-active")) {
                    if (shouldFocus) tab?.focus({ preventScroll: true });
                    return;
                }

                video.pause();
                tabs.forEach(function updateTab(item) {
                    const isActive = item === tab;
                    item.classList.toggle("is-active", isActive);
                    item.setAttribute("aria-selected", isActive ? "true" : "false");
                    item.tabIndex = isActive ? 0 : -1;
                });

                source.src = tab.dataset.videoSrc;
                video.poster = tab.dataset.videoPoster;
                video.setAttribute("aria-label", tab.dataset.videoTitle);
                panel.setAttribute("aria-labelledby", tab.id);
                currentTitle.textContent = tab.dataset.videoTitle;
                currentDuration.textContent = tab.dataset.videoDuration;
                video.load();
                if (shouldFocus) tab.focus({ preventScroll: true });
            }

            tabs.forEach(function bindVideoTab(tab, index) {
                tab.tabIndex = tab.classList.contains("is-active") ? 0 : -1;
                tab.addEventListener("click", function chooseVideo() {
                    activate(tab, false);
                });
                tab.addEventListener("keydown", function navigateVideos(event) {
                    const supportedKeys = ["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End"];
                    if (!supportedKeys.includes(event.key)) return;
                    event.preventDefault();

                    let nextIndex = index;
                    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % tabs.length;
                    if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + tabs.length) % tabs.length;
                    if (event.key === "Home") nextIndex = 0;
                    if (event.key === "End") nextIndex = tabs.length - 1;
                    activate(tabs[nextIndex], true);
                });
            });

            // Warm the remaining posters only after critical page work, so tab switches stay instant
            // without making all three images compete with the hero during the initial render.
            function preloadInactivePosters() {
                tabs.filter(function selectInactivePoster(tab) {
                    return !tab.classList.contains("is-active");
                }).forEach(function prefetchPoster(tab) {
                    const prefetch = document.createElement("link");
                    prefetch.rel = "prefetch";
                    prefetch.as = "image";
                    prefetch.type = "image/webp";
                    prefetch.href = tab.dataset.videoPoster;
                    document.head.appendChild(prefetch);
                });
            }

            if ("requestIdleCallback" in window) {
                window.requestIdleCallback(preloadInactivePosters, { timeout: 2000 });
            } else {
                window.setTimeout(preloadInactivePosters, 500);
            }
        });
    })();

    /**
     * Attempts to open the native Mac App Store while preserving a normal web
     * URL for crawlers, disabled JavaScript, and modified clicks.
     */
    (function initializeAppStoreDeepLinks() {
        document.querySelectorAll("[data-appstore-deeplink]").forEach(function bindBadge(badge) {
            const webURL = badge.getAttribute("href");
            const deepLink = badge.getAttribute("data-appstore-deeplink");
            if (!webURL || !deepLink) return;

            badge.addEventListener("click", function openAppStore(event) {
                if (
                    event.defaultPrevented ||
                    event.button !== 0 ||
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey
                ) {
                    return;
                }

                event.preventDefault();
                let switchedAway = false;
                const markSwitched = function markSwitched() { switchedAway = true; };

                document.addEventListener("visibilitychange", markSwitched, { once: true });
                window.addEventListener("blur", markSwitched, { once: true });
                window.addEventListener("pagehide", markSwitched, { once: true });
                window.location.href = deepLink;

                window.setTimeout(function fallBackToWebStore() {
                    document.removeEventListener("visibilitychange", markSwitched);
                    window.removeEventListener("blur", markSwitched);
                    window.removeEventListener("pagehide", markSwitched);
                    if (!switchedAway && !document.hidden) {
                        window.open(webURL, "_blank", "noopener,noreferrer");
                    }
                }, 1200);
            });
        });
    })();
})();
