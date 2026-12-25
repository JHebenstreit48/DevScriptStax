import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Hooks = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/mocha/basics/authoring/hooks';

  return (
    <>
      <PageLayout>
        <PageTitle title="Hooks" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Hooks;
