import React from 'react';
import { ModalType } from '../types';
import { FeatureDetailPage } from './FeatureDetailPage';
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

  // Route: /resources/guides/:itemSlug, /resources/videos/:itemSlug, /resources/case-studies/:itemSlug
  if ((slug === 'guides' || slug === 'videos' || slug === 'case-studies') && itemSlug) {
    const resourceType =
      slug === 'guides'
        ? 'guide'
        : slug === 'videos'
          ? 'video'
          : 'case-study';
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

  // Route: /resources, /resources/guides, /resources/videos, /resources/case-studies
  if (slug === '' || slug === 'guides' || slug === 'videos' || slug === 'case-studies') {
    const activeFilter =
      slug === 'guides'
        ? 'guide'
        : slug === 'videos'
          ? 'video'
          : slug === 'case-studies'
            ? 'case-study'
            : 'all';
    return <ResourcesHub activeFilter={activeFilter} onOpenModal={onOpenModal} />;
  }

  // Unknown /resources/* path falls back to existing app fallback
  return <HomePage onOpenModal={onOpenModal} />;
};
