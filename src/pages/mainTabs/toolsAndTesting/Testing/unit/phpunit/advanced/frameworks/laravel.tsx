import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Laravel = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/phpunit/advanced/frameworks/laravel';

  return (
    <>
      <PageLayout>
        <PageTitle title="Laravel Integration" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Laravel;
