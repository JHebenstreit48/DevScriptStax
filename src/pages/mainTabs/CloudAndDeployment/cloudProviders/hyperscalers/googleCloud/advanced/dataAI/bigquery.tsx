import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const BigQuery = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/dataAI/bigquery';

  return (
    <>
      <PageLayout>
        <PageTitle title="BigQuery" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default BigQuery;
