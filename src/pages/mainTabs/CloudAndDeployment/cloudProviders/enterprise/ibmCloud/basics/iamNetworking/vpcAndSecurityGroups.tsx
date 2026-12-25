import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VPCAndSecurityGroups = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/enterprise/ibmCloud/basics/iamNetworking/vpcAndSecurityGroups';

  return (
    <>
      <PageLayout>
        <PageTitle title="VPC & Security Groups" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VPCAndSecurityGroups;
