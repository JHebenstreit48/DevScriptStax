import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RuntimeGuards = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/advanced/validationAndTypes/runtimeGuards';

  return (
    <>
      <PageLayout>
        <PageTitle title="Runtime Guards" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RuntimeGuards;
