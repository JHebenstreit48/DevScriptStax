import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DiscoveryRules = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/pytest/advanced/discoveryAndOrganization/discoveryRules';

  return (
    <>
      <PageLayout>
        <PageTitle title="Discovery Rules" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DiscoveryRules;
