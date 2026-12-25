import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const IBMDb2 = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/enterprise/ibmCloud/basics/coreServices/ibmDb2';

  return (
    <>
      <PageLayout>
        <PageTitle title="IBM Db2" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default IBMDb2;
