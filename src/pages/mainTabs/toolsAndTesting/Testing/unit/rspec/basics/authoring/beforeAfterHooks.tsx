import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const BeforeAfterHooks = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/rspec/basics/authoring/beforeAfterHooks';

  return (
    <>
      <PageLayout>
        <PageTitle title="before & after Hooks" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default BeforeAfterHooks;
