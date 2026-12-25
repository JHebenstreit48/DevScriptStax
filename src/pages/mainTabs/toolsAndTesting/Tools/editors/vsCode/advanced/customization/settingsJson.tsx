import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SettingsJson = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/advanced/customization/settingsJson';

  return (
    <>
      <PageLayout>
        <PageTitle title="settings.json" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SettingsJson;
