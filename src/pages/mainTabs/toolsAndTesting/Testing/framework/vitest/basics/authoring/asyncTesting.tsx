import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AsyncTesting = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/vitest/basics/authoring/asyncTesting';

  return (
    <>
      <PageLayout>
        <PageTitle title="Async Testing" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AsyncTesting;
