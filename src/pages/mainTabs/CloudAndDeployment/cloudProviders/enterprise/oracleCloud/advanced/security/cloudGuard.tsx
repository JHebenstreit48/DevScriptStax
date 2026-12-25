import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CloudGuard = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/enterprise/oracleCloud/advanced/security/cloudGuard';

  return (
    <>
      <PageLayout>
        <PageTitle title="Cloud Guard" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CloudGuard;
