import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ESMVsCJS = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/jest/advanced/modulesTransforms/esmVsCJS';

  return (
    <>
      <PageLayout>
        <PageTitle title="ESM vs CJS" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ESMVsCJS;
