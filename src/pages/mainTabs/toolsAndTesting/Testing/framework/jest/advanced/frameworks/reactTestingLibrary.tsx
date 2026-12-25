import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ReactTestingLibrary = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/jest/advanced/frameworks/reactTestingLibrary';

  return (
    <>
      <PageLayout>
        <PageTitle title="React Testing Library" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ReactTestingLibrary;
