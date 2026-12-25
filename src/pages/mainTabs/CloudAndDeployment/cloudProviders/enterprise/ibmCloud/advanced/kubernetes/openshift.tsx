import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const OpenShift = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/enterprise/ibmCloud/advanced/kubernetes/openshift';

  return (
    <>
      <PageLayout>
        <PageTitle title="OpenShift on IBM Cloud" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default OpenShift;
