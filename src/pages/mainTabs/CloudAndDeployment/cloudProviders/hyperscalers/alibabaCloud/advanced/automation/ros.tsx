import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ROS = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/advanced/automation/ros';

  return (
    <>
      <PageLayout>
        <PageTitle title="ROS (Resource Orchestration)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ROS;
