import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Custom = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/rspec/basics/matchers/custom';

  return (
    <>
      <PageLayout>
        <PageTitle title="Custom Matchers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Custom;
