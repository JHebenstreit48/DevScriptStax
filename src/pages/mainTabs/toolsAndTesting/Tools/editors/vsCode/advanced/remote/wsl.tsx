import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const WSL = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/advanced/remote/wsl';

  return (
    <>
      <PageLayout>
        <PageTitle title="WSL" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default WSL;
