import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RuntimeInjection = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/advanced/patterns/runtimeInjection';

  return (
    <>
      <PageLayout>
        <PageTitle title="Runtime Injection" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RuntimeInjection;
