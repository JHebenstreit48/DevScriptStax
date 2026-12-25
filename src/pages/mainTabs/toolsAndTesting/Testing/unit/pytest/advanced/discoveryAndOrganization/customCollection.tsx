import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CustomCollection = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/pytest/advanced/discoveryAndOrganization/customCollection';

  return (
    <>
      <PageLayout>
        <PageTitle title="Custom Collection" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CustomCollection;
