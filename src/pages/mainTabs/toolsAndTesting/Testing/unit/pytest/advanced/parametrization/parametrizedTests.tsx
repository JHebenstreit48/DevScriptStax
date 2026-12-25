import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ParametrizedTests = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/pytest/advanced/parametrization/parametrizedTests';

  return (
    <>
      <PageLayout>
        <PageTitle title="Parametrized Tests" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ParametrizedTests;
