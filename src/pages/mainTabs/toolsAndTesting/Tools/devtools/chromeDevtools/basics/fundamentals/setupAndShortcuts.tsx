import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SetupAndShortcuts = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/devtools/chromeDevtools/basics/fundamentals/setupAndShortcuts';

  return (
    <>
      <PageLayout>
        <PageTitle title="Setup & Shortcuts" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SetupAndShortcuts;
