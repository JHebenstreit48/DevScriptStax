import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PyprojectAndPytestIni = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/pytest/advanced/ciAndConfig/pyprojectAndPytestIni';

  return (
    <>
      <PageLayout>
        <PageTitle title="pyproject / pytest.ini" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PyprojectAndPytestIni;
