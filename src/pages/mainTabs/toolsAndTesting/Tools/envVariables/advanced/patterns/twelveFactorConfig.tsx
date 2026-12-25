import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TwelveFactorConfig = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/advanced/patterns/twelveFactorConfig';

  return (
    <>
      <PageLayout>
        <PageTitle title="Twelve-Factor Config" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TwelveFactorConfig;
