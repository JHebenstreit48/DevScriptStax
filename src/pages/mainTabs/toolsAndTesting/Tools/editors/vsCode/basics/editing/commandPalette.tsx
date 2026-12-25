import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CommandPalette = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/basics/editing/commandPalette';

  return (
    <>
      <PageLayout>
        <PageTitle title="Command Palette" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CommandPalette;
