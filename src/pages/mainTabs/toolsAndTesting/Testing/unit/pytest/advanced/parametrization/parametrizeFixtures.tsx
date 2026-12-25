import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ParametrizeFixtures = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/pytest/advanced/parametrization/parametrizeFixtures';

  return (
    <>
      <PageLayout>
        <PageTitle title="Parametrize Fixtures" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ParametrizeFixtures;
