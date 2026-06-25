"use client";
import { useEffect } from "react";

export default function RunScripts() {
  useEffect(() => {
    if ((window as any).__scriptsRun) return;
    (window as any).__scriptsRun = true;

    const scripts = Array.from(document.querySelectorAll('script[data-managed="true"]')) as HTMLScriptElement[];
    let promise = Promise.resolve();

    scripts.forEach(oldScript => {
      promise = promise.then(() => new Promise((resolve) => {
        const newScript = document.createElement('script');
        
        Array.from(oldScript.attributes).forEach(attr => {
          if (attr.name !== 'type' && attr.name !== 'data-managed') {
            newScript.setAttribute(attr.name, attr.value);
          }
        });

        if (oldScript.id === 'wp-emoji-settings') {
          newScript.type = 'application/json';
        } else if (oldScript.innerHTML.includes('/*! This file is auto-generated */')) {
          newScript.type = 'module';
        } else if (oldScript.innerHTML.includes('{\"prefetch\"')) {
          newScript.type = 'speculationrules';
        } else {
          newScript.type = 'text/javascript';
        }

        if (oldScript.src) {
          newScript.async = false;
          newScript.onload = () => resolve(undefined);
          newScript.onerror = () => resolve(undefined);
          oldScript.parentNode?.replaceChild(newScript, oldScript);
        } else {
          newScript.innerHTML = oldScript.innerHTML;
          try {
            oldScript.parentNode?.replaceChild(newScript, oldScript);
          } catch (e) {
            console.error('Failed to append script', oldScript.id, e);
          }
          resolve(undefined);
        }
      }));
    });

    // After all scripts have executed, we need to trigger the window load event.
    // This is because the scripts are injected after the page has already loaded,
    // so any jQuery $(window).on('load') handlers (like the preloader hider) won't run.
    promise.then(() => {
      setTimeout(() => {
        // Dispatch native event
        window.dispatchEvent(new Event('load'));
        
        // Dispatch jQuery event if available
        if ((window as any).jQuery) {
          (window as any).jQuery(window).trigger('load');
        }

        // Failsafe: manually hide the preloader
        const preloader = document.querySelector('.theme-preloader') as HTMLElement;
        if (preloader) {
          preloader.style.transition = 'opacity 0.5s ease';
          preloader.style.opacity = '0';
          setTimeout(() => {
            preloader.style.display = 'none';
          }, 500);
        }
      }, 300); // Slight delay to ensure scripts finished initializing
    });
  }, []);

  return null;
}
