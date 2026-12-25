import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RotationAndExposure = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/advanced/securityAndSecrets/rotationAndExposure';

  return (
    <>
      <PageLayout>
        <PageTitle title="Rotation & Exposure" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RotationAndExposure;
