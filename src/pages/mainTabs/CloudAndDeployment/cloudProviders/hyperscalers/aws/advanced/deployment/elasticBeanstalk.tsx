import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ElasticBeanstalk = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/deployment/elasticBeanstalk';

  return (
    <>
      <PageLayout>
        <PageTitle title="Elastic Beanstalk" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ElasticBeanstalk;
