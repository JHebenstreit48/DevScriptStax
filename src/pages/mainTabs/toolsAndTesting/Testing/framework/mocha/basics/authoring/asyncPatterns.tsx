import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AsyncPatterns = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/mocha/basics/authoring/asyncPatterns';

  return (
    <>
      <PageLayout>
        <PageTitle title="Async Patterns" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AsyncPatterns;
