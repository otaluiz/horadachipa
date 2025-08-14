import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
}

const SEOHead = ({ 
  title, 
  description, 
  keywords, 
  canonical,
  ogImage = "/logo/logo.webp"
}: SEOHeadProps) => {
  const location = useLocation();
  
  useEffect(() => {
    // Update title
    if (title) {
      document.title = title;
    }
    
    // Update meta description
    if (description) {
      let descMeta = document.querySelector('meta[name="description"]');
      if (!descMeta) {
        descMeta = document.createElement('meta');
        descMeta.setAttribute('name', 'description');
        document.head.appendChild(descMeta);
      }
      descMeta.setAttribute('content', description);
    }
    
    // Update keywords
    if (keywords) {
      let keywordsMeta = document.querySelector('meta[name="keywords"]');
      if (!keywordsMeta) {
        keywordsMeta = document.createElement('meta');
        keywordsMeta.setAttribute('name', 'keywords');
        document.head.appendChild(keywordsMeta);
      }
      keywordsMeta.setAttribute('content', keywords);
    }
    
    // Update canonical URL
    const currentCanonical = canonical || `https://horadachipa.com.br${location.pathname}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', currentCanonical);
    
    // Update Open Graph tags
    const ogTags = [
      { property: 'og:title', content: title || document.title },
      { property: 'og:description', content: description || '' },
      { property: 'og:url', content: currentCanonical },
      { property: 'og:image', content: `https://horadachipa.com.br${ogImage}` }
    ];
    
    ogTags.forEach(({ property, content }) => {
      if (content) {
        let ogMeta = document.querySelector(`meta[property="${property}"]`);
        if (!ogMeta) {
          ogMeta = document.createElement('meta');
          ogMeta.setAttribute('property', property);
          document.head.appendChild(ogMeta);
        }
        ogMeta.setAttribute('content', content);
      }
    });
    
    // Update Twitter tags
    const twitterTags = [
      { name: 'twitter:title', content: title || document.title },
      { name: 'twitter:description', content: description || '' },
      { name: 'twitter:image', content: `https://horadachipa.com.br${ogImage}` }
    ];
    
    twitterTags.forEach(({ name, content }) => {
      if (content) {
        let twitterMeta = document.querySelector(`meta[name="${name}"]`);
        if (!twitterMeta) {
          twitterMeta = document.createElement('meta');
          twitterMeta.setAttribute('name', name);
          document.head.appendChild(twitterMeta);
        }
        twitterMeta.setAttribute('content', content);
      }
    });
    
  }, [title, description, keywords, canonical, ogImage, location.pathname]);
  
  return null;
};

export default SEOHead;