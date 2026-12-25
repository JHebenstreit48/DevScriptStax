import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RAMIAM = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/basics/networkingIAM/ramIAM';

  return (
    <>
      <PageLayout>
        <PageTitle title="RAM (IAM)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RAMIAM;
