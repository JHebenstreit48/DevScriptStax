import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ApsaraDBRDS = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/basics/coreServices/apsaradbRDS';

  return (
    <>
      <PageLayout>
        <PageTitle title="ApsaraDB (RDS)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ApsaraDBRDS;
