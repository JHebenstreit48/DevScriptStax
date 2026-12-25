import pages from '@/domain/navigation/mainTabs';

// Used by applyPlan.ts to compare the whole menu before and after a split
process.stdout.write(JSON.stringify(pages));