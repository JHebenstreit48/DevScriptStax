import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SettingsSync = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/advanced/workspaces/settingsSync';

  return (
    <>
      <PageLayout>
        <PageTitle title="Settings Sync" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SettingsSync;
