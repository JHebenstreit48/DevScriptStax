import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SettingsBasics = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/basics/workspace/settingsBasics';

  return (
    <>
      <PageLayout>
        <PageTitle title="Settings Basics" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SettingsBasics;
