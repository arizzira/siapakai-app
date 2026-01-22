import * as AmanaiaHero from '../components/blocks/culinary/AmaniaHero';
import * as AmanaiaStory from '../components/blocks/culinary/AmaniaStory';
import * as AmanaiaOutlets from '../components/blocks/culinary/AmaniaOutlets';
import * as AmanaiaPromo from '../components/blocks/culinary/AmaniaPromo';

// Export Registry Object
export const BLOCK_REGISTRY: any = {
  
  // --- BLOK KULINER PREMIUM (AMANAIA) ---
  'amanaia-hero': {
      view: AmanaiaHero.AmanaiaHeroView,
      edit: AmanaiaHero.AmanaiaHeroForm,
      label: 'Hero Elegan',
      category: 'Kuliner Premium',
      defaultContent: AmanaiaHero.defaultContent
  },
  'amanaia-story': {
      view: AmanaiaStory.AmanaiaStoryView,
      edit: AmanaiaStory.AmanaiaStoryForm,
      label: 'Story Split',
      category: 'Kuliner Premium',
      defaultContent: AmanaiaStory.defaultContent
  },
  'amanaia-outlets': {
      view: AmanaiaOutlets.AmanaiaOutletsView,
      edit: AmanaiaOutlets.AmanaiaOutletsForm,
      label: 'Outlet Grid',
      category: 'Kuliner Premium',
      defaultContent: AmanaiaOutlets.defaultContent
  },
  'amanaia-promo': {
      view: AmanaiaPromo.AmanaiaPromoView,
      edit: AmanaiaPromo.AmanaiaPromoForm,
      label: 'Promo Section',
      category: 'Kuliner Premium',
      defaultContent: AmanaiaPromo.defaultContent
  },

  // ... (Anda bisa menambahkan blok bisnis/lainnya di sini nanti) ...
};