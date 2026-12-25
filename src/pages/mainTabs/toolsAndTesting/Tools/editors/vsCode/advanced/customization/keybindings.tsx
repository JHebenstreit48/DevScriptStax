import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Keybindings = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/advanced/customization/keybindings';

  return (
    <>
      <PageLayout>
        <PageTitle title="Keybindings" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Keybindings;
