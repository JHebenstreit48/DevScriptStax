import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RDS = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/coreServices/rds';

  return (
    <>
      <PageLayout>
        <PageTitle title="RDS (Databases)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RDS;
