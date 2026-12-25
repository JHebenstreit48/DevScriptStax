import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const EnvCmdAndDirenv = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/tools/cliHelpers/envCmdAndDirenv';

  return (
    <>
      <PageLayout>
        <PageTitle title="env-cmd & direnv" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default EnvCmdAndDirenv;
