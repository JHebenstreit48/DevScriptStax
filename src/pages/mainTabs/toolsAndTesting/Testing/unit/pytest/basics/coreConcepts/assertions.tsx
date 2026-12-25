import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Assertions = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/pytest/basics/coreConcepts/assertions';

  return (
    <>
      <PageLayout>
        <PageTitle title="Assertions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Assertions;
