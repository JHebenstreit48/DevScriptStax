import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CrossEnv = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/tools/cliHelpers/crossEnv';

  return (
    <>
      <PageLayout>
        <PageTitle title="cross-env" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CrossEnv;
