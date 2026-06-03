import HeroBlock from './block-renderers/HeroBlock';
import TestimonialsBlock from './block-renderers/TestimonialsBlock';
import ContactBlock from './block-renderers/ContactBlock';
import FeaturesBlock from './block-renderers/FeaturesBlock';
import StatsBlock from './block-renderers/StatsBlock';
import PricingBlock from './block-renderers/PricingBlock';
import { AboutBlock, FAQBlock, TeamBlock, CTABlock, GalleryBlock, StepsBlock, LogoBarBlock, VideoBlock } from './block-renderers/GenericBlocks';
import BlogBlock from './block-renderers/BlogBlock';
import NavbarBlock from './block-renderers/NavbarBlock';
import FooterBlock from './block-renderers/FooterBlock';
import EcommerceBlock from './block-renderers/EcommerceBlock';
import PremiumEffectsWrapper from './block-renderers/PremiumEffectsWrapper';

function renderInner(block, props) {
  switch (block.type) {
    case 'hero':         return <HeroBlock {...props} />;
    case 'features':     return <FeaturesBlock {...props} />;
    case 'testimonials': return <TestimonialsBlock {...props} />;
    case 'contact':      return <ContactBlock {...props} />;
    case 'stats':        return <StatsBlock {...props} />;
    case 'pricing':      return <PricingBlock {...props} />;
    case 'about':        return <AboutBlock {...props} />;
    case 'faq':          return <FAQBlock {...props} />;
    case 'team':         return <TeamBlock {...props} />;
    case 'cta':          return <CTABlock {...props} />;
    case 'gallery':      return <GalleryBlock {...props} />;
    case 'steps':        return <StepsBlock {...props} />;
    case 'logo_bar':     return <LogoBarBlock {...props} />;
    case 'video':        return <VideoBlock {...props} />;
    case 'blog':         return <BlogBlock {...props} />;
    case 'navbar':       return <NavbarBlock {...props} />;
    case 'footer':       return <FooterBlock {...props} />;
    case 'ecommerce':    return <EcommerceBlock {...props} />;
    default:             return null;
  }
}

export default function BlockRenderer({ block, design, pageId, isEditing }) {
  if (!block || !block.type) return null;
  const props = { block, design, pageId, isEditing };

  // Navbar and footer don't need scroll reveal — they're always visible
  if (block.type === 'navbar' || block.type === 'footer') {
    return renderInner(block, props);
  }

  return (
    <PremiumEffectsWrapper block={block} design={design} isEditing={isEditing}>
      {renderInner(block, props)}
    </PremiumEffectsWrapper>
  );
}