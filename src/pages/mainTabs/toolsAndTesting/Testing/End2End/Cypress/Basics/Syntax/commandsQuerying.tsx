import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CommandsQuerying = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/End2End/Cypress/Basics/Syntax/commandsQuerying';

  return (
    <>
      <PageLayout>
        <PageTitle title="Commands & Querying" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CommandsQuerying;
