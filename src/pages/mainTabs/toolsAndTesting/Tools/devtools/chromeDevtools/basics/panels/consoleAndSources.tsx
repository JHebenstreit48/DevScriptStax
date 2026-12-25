import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ConsoleAndSources = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/devtools/chromeDevtools/basics/panels/consoleAndSources';

  return (
    <>
      <PageLayout>
        <PageTitle title="Console & Sources" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ConsoleAndSources;
