import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TsOrBabelJest = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/jest/basics/typescript/tsOrBabelJest';

  return (
    <>
      <PageLayout>
        <PageTitle title="ts-jest / babel-jest" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TsOrBabelJest;
