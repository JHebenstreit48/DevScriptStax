import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ExtensionProfiling = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/advanced/performance/extensionProfiling';

  return (
    <>
      <PageLayout>
        <PageTitle title="Extension Profiling" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ExtensionProfiling;
