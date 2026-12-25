import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PluginTuning = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/advanced/performance/pluginTuning';

  return (
    <>
      <PageLayout>
        <PageTitle title="Plugin Tuning" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PluginTuning;
