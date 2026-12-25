import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const OuterJoinPatterns = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Basics/joins/outerJoinPatterns';

  return (
    <>
      <PageLayout>
        <PageTitle title="Outer Join Patterns" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default OuterJoinPatterns;
