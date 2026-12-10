import React from 'react';
import { ModalType } from '../types';
import { FeatureDetailPage } from './FeatureDetailPage';
import { SocialProofSection } from '../components/home/SocialProofSection';
import { ResourcesHub } from '../components/resources/ResourcesHub';
import { ResourceDetailPage } from './resources/ResourceDetailPage';
import { getResource } from '../data/resourcesData';
import { HomePage } from './HomePage';

interface ResourcesPageProps {
  slug: string;
  itemSlug?: string;
  onOpenModal: (type: ModalType) => void;
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({
  slug,
  itemSlug,
  onOpenModal
}) => {
  // Route: /resources/templates -> Dedicated marketing templates page
  if (slug === 'templates' && !itemSlug) {
    return <FeatureDetailPage slug="templates" onOpenModal={onOpenModal} />;
  }

  // Route: /resources/case-studies
  if (slug === 'case-studies' && !itemSlug) {
    return (
      <div className="pt-24 pb-20">
        <SocialProofSection />
      </div>
    );
  }

  // Route: /resources/guides/:itemSlug or /resources/videos/:itemSlug
  if ((slug === 'guides' || slug === 'videos') && itemSlug) {
    const resourceType = slug === 'guides' ? 'guide' : 'video';
    const item = getResource(resourceType, itemSlug);
    if (!item) {
      return <HomePage onOpenModal={onOpenModal} />;
    }
    return (
      <ResourceDetailPage
        type={resourceType}
        itemSlug={itemSlug}
        onOpenModal={onOpenModal}
      />
    );
  }

  // Route: /resources, /resources/guides, /resources/videos
  if (slug === '' || slug === 'guides' || slug === 'videos') {
    const activeFilter =
      slug === 'guides' ? 'guide' : slug === 'videos' ? 'video' : 'all';
    return <ResourcesHub activeFilter={activeFilter} onOpenModal={onOpenModal} />;
  }

  // Unknown /resources/* path falls back to existing app fallback
  return <HomePage onOpenModal={onOpenModal} />;
};
