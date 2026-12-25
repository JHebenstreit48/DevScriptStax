import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FunctionsModules = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/jest/basics/mocking/functionsModules';

  return (
    <>
      <PageLayout>
        <PageTitle title="Functions & Modules" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FunctionsModules;
