import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const OKE = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/enterprise/oracleCloud/advanced/architecture/oke';

  return (
    <>
      <PageLayout>
        <PageTitle title="OKE (Kubernetes Engine)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default OKE;
