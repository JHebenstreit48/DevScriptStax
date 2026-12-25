import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const BlackboxingAndIgnore = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/devtools/chromeDevtools/advanced/debugWorkflow/blackboxingAndIgnore';

  return (
    <>
      <PageLayout>
        <PageTitle title="Blackboxing & Ignore" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default BlackboxingAndIgnore;
