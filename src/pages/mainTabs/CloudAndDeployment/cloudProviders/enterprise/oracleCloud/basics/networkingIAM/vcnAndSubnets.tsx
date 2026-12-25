import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VCNAndSubnets = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/enterprise/oracleCloud/basics/networkingIAM/vcnAndSubnets';

  return (
    <>
      <PageLayout>
        <PageTitle title="VCN & Subnets" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VCNAndSubnets;
