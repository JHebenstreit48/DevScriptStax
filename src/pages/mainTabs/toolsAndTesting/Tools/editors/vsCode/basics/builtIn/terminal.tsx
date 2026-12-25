import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Terminal = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/basics/builtIn/terminal';

  return (
    <>
      <PageLayout>
        <PageTitle title="Integrated Terminal" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Terminal;
