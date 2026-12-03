import type {
  CapabilityId,
  ExperienceCategory,
  ExperienceItem,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';

export interface ContactFormInput {
  name: string;
  email: string;
  scope: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function filterExperience(
  items: ExperienceItem[],
  category: ExperienceCategory,
  activeCapability: CapabilityId | null
): ExperienceItem[] {
  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const matchesCapability =
      activeCapability === null || item.capabilities.includes(activeCapability);
    return matchesCategory && matchesCapability;
  });
}

export function filterProjects(
  items: ProjectItem[],
  category: ProjectCategory,
  activeCapability: CapabilityId | null
): ProjectItem[] {
  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const matchesCapability =
      activeCapability === null || item.capabilities.includes(activeCapability);
    return matchesCategory && matchesCapability;
  });
}

export function getCapabilityMatchCount(
  capabilityId: CapabilityId,
  experiences: ExperienceItem[],
  projects: ProjectItem[]
): { experienceCount: number; projectCount: number } {
  return {
    experienceCount: experiences.filter((e) => e.capabilities.includes(capabilityId)).length,
    projectCount: projects.filter((p) => p.capabilities.includes(capabilityId)).length,
  };
}

export function validateContactForm(input: ContactFormInput): {
  valid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please share a brief note (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
