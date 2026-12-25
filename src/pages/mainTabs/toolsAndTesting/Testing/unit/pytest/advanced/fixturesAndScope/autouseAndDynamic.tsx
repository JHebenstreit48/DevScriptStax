import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AutouseAndDynamic = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/pytest/advanced/fixturesAndScope/autouseAndDynamic';

  return (
    <>
      <PageLayout>
        <PageTitle title="Autouse & Dynamic" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AutouseAndDynamic;
