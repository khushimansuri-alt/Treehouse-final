import { useEffect } from 'react';

export function useDocumentMeta({ title, description, jsonLd, jsonLdId = 'page-jsonld' }) {
  useEffect(() => {
    if (title) {
      document.title = title;
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', title);
    }
    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', description);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', description);
    }
    if (jsonLd) {
      let script = document.getElementById(jsonLdId);
      if (!script) {
        script = document.createElement('script');
        script.id = jsonLdId;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(jsonLd);
    }
    return () => {
      if (jsonLd) {
        const script = document.getElementById(jsonLdId);
        if (script) script.remove();
      }
    };
  }, [title, description, jsonLd, jsonLdId]);
}
