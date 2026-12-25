import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AutonomousDatabase = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/enterprise/oracleCloud/basics/coreServices/autonomousDatabase';

  return (
    <>
      <PageLayout>
        <PageTitle title="Autonomous Database" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AutonomousDatabase;
